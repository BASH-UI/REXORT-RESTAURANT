
const express = require("express");
const supabase = require("./supabaseClient");
const supabaseAdmin = require("./supabaseAdmin");

const app = express();
const PORT = process.env.PORT || 3000;

// Allow our server to understand JSON data
app.use(express.json());

// Serve our restaurant website
app.use(express.static(__dirname));

// Test route
app.get("/api/health", (req, res) => {
    res.json({
        message: "Rexort Restaurant backend is running!"
    });
});
console.log("Menu route registered");
// Get menu items from Supabase
app.get("/api/menu", async (req, res) => {
    const { data, error } = await supabase
        .from("menu_items")
        .select("*")
        .eq("is_available", true);

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.json(data);
});
// SAVE CUSTOMER ORDER
// SAVE CUSTOMER ORDER SECURELY
app.post("/api/orders", async (req, res) => {
    try {
        const {
            customer_name,
            customer_phone,
            delivery_address,
            items
        } = req.body;

        // Validate customer details
        if (
            typeof customer_name !== "string" ||
            !customer_name.trim() ||
            typeof customer_phone !== "string" ||
            !customer_phone.trim() ||
            typeof delivery_address !== "string" ||
            !delivery_address.trim()
        ) {
            return res.status(400).json({
                error: "Please provide valid customer details."
            });
        }

        // Validate order items
        if (
            !Array.isArray(items) ||
            items.length === 0 ||
            items.length > 50
        ) {
            return res.status(400).json({
                error: "Your order must contain valid items."
            });
        }

        for (const item of items) {
            if (
                !Number.isSafeInteger(Number(item.menu_item_id)) ||
                Number(item.menu_item_id) <= 0 ||
                !Number.isSafeInteger(item.quantity) ||
                item.quantity < 1 ||
                item.quantity > 50
            ) {
                return res.status(400).json({
                    error: "Invalid menu item or quantity."
                });
            }
        }

        // Get trusted prices from Supabase
        const itemIds = [
            ...new Set(items.map(item => Number(item.menu_item_id)))
        ];

        const { data: menuItems, error: menuError } = await supabaseAdmin
            .from("menu_items")
            .select("id, price, is_available")
            .in("id", itemIds);

        if (menuError) {
            throw menuError;
        }

        if (
            !menuItems ||
            menuItems.length !== itemIds.length ||
            menuItems.some(item => !item.is_available)
        ) {
            return res.status(400).json({
                error: "One or more menu items are unavailable."
            });
        }

        // Calculate the total using database prices
        const orderItems = items.map(item => {
            const menuItem = menuItems.find(
                dish => dish.id === Number(item.menu_item_id)
            );

            return {
                menu_item_id: menuItem.id,
                quantity: item.quantity,
                unit_price: menuItem.price
            };
        });

        const totalAmount = orderItems.reduce(
            (total, item) =>
                total + Number(item.unit_price) * item.quantity,
            0
        );

        // Save the main order
        const { data: order, error: orderError } = await supabaseAdmin
            .from("orders")
            .insert([{
                customer_name: customer_name.trim(),
                customer_phone: customer_phone.trim(),
                delivery_address: delivery_address.trim(),
                total_amount: totalAmount
            }])
            .select()
            .single();

        if (orderError) {
            throw orderError;
        }

        // Save the individual meals
        const rows = orderItems.map(item => ({
            order_id: order.id,
            ...item
        }));

        const { error: itemsError } = await supabaseAdmin
            .from("order_items")
            .insert(rows);

        if (itemsError) {
            await supabaseAdmin
                .from("orders")
                .delete()
                .eq("id", order.id);

            throw itemsError;
        }

        res.status(201).json({
            message: "Order placed successfully!",
            order_id: order.id
        });

    } catch (error) {
        console.error("Order submission error:", error);

        res.status(500).json({
            error: "Unable to process your order."
        });
    }
});
   
// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
