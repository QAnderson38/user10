sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"sap/learning/user10/test/integration/pages/AddressList",
	"sap/learning/user10/test/integration/pages/AddressObjectPage"
], function (JourneyRunner, AddressList, AddressObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('sap/learning/user10') + '/test/flp.html#app-preview',
        pages: {
			onTheAddressList: AddressList,
			onTheAddressObjectPage: AddressObjectPage
        },
        async: true
    });

    return runner;
});

