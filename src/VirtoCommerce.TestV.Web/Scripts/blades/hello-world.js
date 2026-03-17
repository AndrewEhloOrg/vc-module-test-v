angular.module('VirtoCommerce.TestV')
    .controller('VirtoCommerce.TestV.helloWorldController', ['$scope', 'VirtoCommerce.TestV.webApi', function ($scope, api) {
        var blade = $scope.blade;
        blade.title = 'TestV';

        blade.refresh = function () {
            api.get(function (data) {
                blade.title = 'TestV.blades.hello-world.title';
                blade.data = data.result;
                blade.isLoading = false;
            });
        };

        blade.refresh();
    }]);
