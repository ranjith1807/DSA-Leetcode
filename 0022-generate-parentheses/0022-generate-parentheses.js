/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    const result=[];
    function back(current,open,close){
        if(current.length===n*2){
            result.push(current);
            return;
        }
        if(open<n){
            back(current+ "(",open +1,close);
        }
        if(close<open){
            back(current+")",open,close+1);
        }
    }
    back("",0,0);
    return result;
    
};