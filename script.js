// Q1. Find the Smaller Angle 
// PrepBuddy has an analog clock which consists of two hands one for hour and another for minute. She wants to calculate the shorter angle formed between hour and minute hand at any given time. 
// Note: You have to complete Minimal_Angle function. No need to take any input. 

function Minimal_Angle(hour, minute) {
    hour = hour % 12;

    let hourAngle = (30 * hour) + (0.5 * minute);
    let minuteAngle = 6 * minute;

    
    let diff = Math.abs(hourAngle - minuteAngle);


    return Math.min(diff, 360 - diff);
}


console.log(Minimal_Angle(3, 30)); 
console.log(Minimal_Angle(12, 0)); 
console.log(Minimal_Angle(9, 0));   


///////////////<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>////////////////////////


// Q2. Check whether the year is Leap year or not. 
// Write a program which takes an year N as input from the user and find out whether the given year is a Leap Year or not. 
// Note: You have to complete Check_Leap function. No need to take any input. 

function Check_Leap (year){
    if(year%400===0){
        return true;
    } else if (year%100===0){
      return false;
    } else if(year%4===0){
        return true;
    } else {
        return false;
    }
}


console.log(Check_Leap(2000)); 
console.log(Check_Leap(1900));
console.log(Check_Leap(2024)); 
console.log(Check_Leap(2023)); 

/////////////////////<<<<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>////////////////////

// Q3. Perfect Number Check. 
// Have you heard of Perfect numbers? If not let me tell you what is it, Perfect Numbers are integers that are equal to the sum of all its divisors except that number itself. 
// Now, You are given an integer N, write a program to check whether the given number is a Perfect Number or not. 
// Note: You have to complete Perfect _Check function. No need to take any input. 

function Perfect_Check(N){
    let sum = 0;

    for(let i=1; i<=N/2; i++){
      if(N%i===0){
        sum = sum+i;
      }
    }

    return sum ===N;
}


console.log(Perfect_Check(6));  
console.log(Perfect_Check(28)); 
console.log(Perfect_Check(12)); 
console.log(Perfect_Check(496));

/////////////////<<<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>>>>>////////////////////

// Q4. Reverse a Number. 
// Write a program which takes a numebr N as input from the user and You need to reverse the number. 
// Note: You have to complete Reverse_Number function. No need to take any input.


function Reverse_Number (N){
    let rev = 0;
    while(N>0){
        let digit = N%10;
        rev = rev *10 + digit;
        N = Math.floor(N/10);
    }
    return rev;
}

console.log(Reverse_Number(1234));
console.log(Reverse_Number(98765)); 
console.log(Reverse_Number(1000)); 

//////////////<<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>>>>/////////////////

// Q5. Substring Check. 
// You are given two strings S1 and S2, you need to check whether the string S1 is a substring of string S2 or not. 
// Note: You have to complete Substring_Check function. No need to take any input.


function Substring_Check(str1, str2){
   return str2.includes(str1)
}

console.log(Substring_Check("hello", "helloworld")); // true
console.log(Substring_Check("world", "helloworld")); // true
console.log(Substring_Check("test", "helloworld"));  // false
console.log(Substring_Check("abc", "abcd"));  