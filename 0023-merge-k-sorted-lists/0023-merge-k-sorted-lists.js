/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function(lists) {
    if(!lists || lists.length===0) return null;
    function mergeTwoLists(l1,l2){
        const dummy=new ListNode(0);
        let curr=dummy;
        while(l1&&l2){
            if(l1.val<l2.val){
                curr.next=l1;
                l1=l1.next;
            }else{
                curr.next=l2;
                l2=l2.next;
            }
            curr=curr.next;
        }
        curr.next=l1||l2;
        return dummy.next;
    }
    let interval=1;
    while(interval <lists.length){
        for(let i=0;i+interval<lists.length;i+=interval*2){
            lists[i]=mergeTwoLists(lists[i],lists[i+interval]);
        }
        interval *=2;
    }
    return lists[0];
    
};