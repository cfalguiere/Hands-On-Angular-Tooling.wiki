angular.module('myApp')
  .controller('MainCtrl', function ($scope) {

  $scope.newItem = null;

  $scope.addItem = function () {
    $scope.items.push($scope.newItem);
    $scope.newItem = '';
  };

  $scope.items = ['Alice', 'Bob'];

  $scope.doSomething = function (item){
    ...
  };

});

