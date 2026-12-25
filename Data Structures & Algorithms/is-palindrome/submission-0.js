class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
    let clean_s = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    console.log(clean_s)

    let new_s = clean_s.split("");
    console.log(new_s);
    
    let reverse_s = new_s.reverse().join("");
    console.log(reverse_s);
    
    if(clean_s==reverse_s){
        return true;
    }
    else {
        return false;
    }        
    }
}
