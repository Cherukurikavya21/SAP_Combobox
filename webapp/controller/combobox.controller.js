sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/ColumnListItem",
    "sap/m/Text"
], function (Controller, ColumnListItem, Text) {
    "use strict";

    return Controller.extend("combobox.controller.combobox", {

        onSelectionChange: function (oEvent) {
            this.sKey = oEvent.getSource().getSelectedKey();

            var oTable = this.byId("dataTable");

            this.byId("productForm").setVisible(false);
            this.byId("categoryForm").setVisible(false);
            this.byId("supplierForm").setVisible(false);

            oTable.setVisible(true);

            oTable.bindItems({
                path: "/" + this.sKey,
                template: new ColumnListItem({
                    type: "Active",
                    press: this.onItemPress.bind(this),
                    cells: [
                        new Text({ text: "{Name}" }) 
                    ]
                })
            });
        },

        onItemPress: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();

            var oProductForm = this.byId("productForm");
            var oCategoryForm = this.byId("categoryForm");
            var oSupplierForm = this.byId("supplierForm");

            oProductForm.setVisible(false);
            oCategoryForm.setVisible(false);
            oSupplierForm.setVisible(false);

            if (this.sKey === "Products") {
                oProductForm.setBindingContext(oContext);
                oProductForm.setVisible(true);

            } else if (this.sKey === "Categories") {
                oCategoryForm.setBindingContext(oContext);
                oCategoryForm.setVisible(true);

            } else if (this.sKey === "Suppliers") {
                oSupplierForm.setBindingContext(oContext);
                oSupplierForm.setVisible(true);
            }
        }

    });
});