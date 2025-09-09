🍴 Restaurant Management API

start server 
`npm run start`
1️⃣ Inventory
➕ Create Inventory Item

POST /api/inventory

{
  "name": "Tomatoes",
  "quantity": 100,
  "minStockLevel": 20,
  "unit": "kg"
}

📦 Get All Inventory

GET /api/inventory

🔄 Update Inventory Quantity (+ or -)

PUT /api/inventory/:id

{
  "quantity": -10
}


👉 Decreases stock by 10. Will log a low stock alert if below minStockLevel.

2️⃣ Menu
➕ Create Menu Item

POST /api/menu

{
  "name": "Margherita Pizza",
  "description": "Classic pizza with cheese and tomato",
  "price": 12.5,
  "category": "Main Course",
  "isAvailable": true
}

📜 Get All Menu Items

GET /api/menu

📜 Get Menu Item by ID

GET /api/menu/:id

✏️ Update Menu Item

PUT /api/menu/:id

{
  "price": 14.0,
  "isAvailable": true
}

❌ Delete Menu Item

DELETE /api/menu/:id

3️⃣ Orders
🛒 Place an Order

POST /api/orders

{
  "tableId": "64f23b6a0c9a8b1234abcd12",
  "items": [
    {
      "menuItem": "64f23c8f0c9a8b1234abcd34",
      "quantity": 2
    },
    {
      "menuItem": "64f23c900c9a8b1234abcd56",
      "quantity": 1
    }
  ]
}


👉 This will also update the Table status to Occupied.

📜 Get Orders by Table

GET /api/orders/table/:tableId

🔄 Update Order Status

PUT /api/orders/:id

{
  "status": "Completed"
}

4️⃣ Tables & Reservations
📜 Get All Tables

GET /api/tables

📜 Get Available Tables

GET /api/tables/available

➕ Reserve Table

POST /api/tables/reserve

{
  "tableId": "64f23b6a0c9a8b1234abcd12",
  "name": "John Doe",
  "contact": "+251911223344",
  "startTime": "2025-09-08T18:00:00Z",
  "endTime": "2025-09-08T20:00:00Z",
  "numberOfGuests": 4
}


👉 This will set table status to Reserved.

🔄 Update Table Status

PUT /api/tables/:id

{
  "status": "Available"
}