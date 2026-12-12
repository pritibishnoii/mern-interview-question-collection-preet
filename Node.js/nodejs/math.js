
//local modules

function add(a,b){
    return a+b;
}

//assigning add function to the whole  module.exports
// module.exports= add; // function:add





// module.exports is an object and we are adding add property  like this
// module.exports.add=add;    // {add: [function:add]}
module.exports = {
  // { add: [Function: add] }
  add: add,
};

