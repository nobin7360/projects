// // let a=20
// // let b=a
// //  a=30
// // console.log(a);
// // console.log(b);

// const c=[2,5,6,8,7]
// console.log(c);
// const d=c;

// console.log(d);
// d[2]=10
// console.log(c);
// console.log(d);




// JavaScript program to find approximation of an ordinary
// differential equation using euler method

   // Consider a differential equation
    // dy/dx=(x + y + xy)
// Driver Code

    // Initial Values
    let x0 = 0;
    let y0 = 1;
    let h = 0.025;
  
    // Value of x at which we need approximation
    let x = 0.1;
  


// This code is contributed by chinmoy1997pal.


    function func(x, y)
    {
        return (x + y + x * y);
    }
  
    // Function for Euler formula
    function euler(x0, y, h, x)
    {
        let temp = -0;
  
        // Iterating till the point at which we
        // need approximation
        while (x0 < x) {
            temp = y;
            y = y + h * func(x0, y);
            x0 = x0 + h;
        }
  
        // Printing approximation
        console.log("Approximate solution at x = "
                           + x + " is " + y);
    }

    euler(x0, y0, h, x);