angular.module('VirtoCommerce.TestV')
    .factory('VirtoCommerce.TestV.webApi', ['$resource', function ($resource) {
        return $resource('api/test-v');
    }]);
