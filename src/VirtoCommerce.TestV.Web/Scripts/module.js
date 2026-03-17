// Call this to register your module to main application
var moduleName = 'VirtoCommerce.TestV';

if (AppDependencies !== undefined) {
    AppDependencies.push(moduleName);
}

angular.module(moduleName, [])
    .config(['$stateProvider',
        function ($stateProvider) {
            $stateProvider
                .state('workspace.TestVState', {
                    url: '/test-v',
                    templateUrl: '$(Platform)/Scripts/common/templates/home.tpl.html',
                    controller: [
                        'platformWebApp.bladeNavigationService',
                        function (bladeNavigationService) {
                            var newBlade = {
                                id: 'blade1',
                                controller: 'VirtoCommerce.TestV.helloWorldController',
                                template: 'Modules/$(VirtoCommerce.TestV)/Scripts/blades/hello-world.html',
                                isClosingDisabled: true,
                            };
                            bladeNavigationService.showBlade(newBlade);
                        }
                    ]
                });
        }
    ])
    .run(['platformWebApp.mainMenuService', '$state',
        function (mainMenuService, $state) {
            //Register module in main menu
            var menuItem = {
                path: 'browse/test-v',
                icon: 'fa fa-cube',
                title: 'TestV',
                priority: 100,
                action: function () { $state.go('workspace.TestVState'); },
                permission: 'test-v:access',
            };
            mainMenuService.addMenuItem(menuItem);
        }
    ]);
