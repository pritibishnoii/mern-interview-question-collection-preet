const user ={name:"vipin"};
user.name="priti";

console.log(user)
// user={}




for(var i =0;i<3;i++){
  setTimeout(() => {
    // console.log(i);
  }, 1000);
}//  // only one i exists for the whole loop, and all 3 callbacks share it. That shared variable is the real reason for the bug.
// let creates a new i for each loop iteration, so each callback closes over its own copy.


for(var i=0;i<3;i++){
    (function(j){
        setTimeout(() => {
            console.log(j)
        }, 0);
    })(i)
}

// 
// Fix 3: the third argument of setTimeout

for (var i = 0; i < 3; i++) {
  setTimeout((j) => console.log(j), 0, i);
}//



