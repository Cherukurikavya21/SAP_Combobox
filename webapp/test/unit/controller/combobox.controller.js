/*global QUnit*/

sap.ui.define([
	"combobox/controller/combobox.controller"
], function (Controller) {
	"use strict";

	QUnit.module("combobox Controller");

	QUnit.test("I should test the combobox controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
