# Remaining Entities To Build (same pattern as Product.java)
- Supplier.java
- Customer.java
- PurchaseOrder.java / PurchaseItem.java
- SalesOrder.java / SalesItem.java
- Stock.java
- InventoryTransaction.java
- Invoice.java
- Payment.java
- AuditLog.java
- Notification.java

Each follows: @Entity -> fields -> relationships (@ManyToOne/@OneToMany) -> timestamps.
We'll build these one by one in upcoming modules, exactly like Product.java.
