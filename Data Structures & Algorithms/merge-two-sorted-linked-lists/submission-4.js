class Solution {
    mergeTwoLists(list1, list2) {
        if (!list1) {
            return list2
        }
        if (!list2) {
            return list1
        }
        let final = new ListNode(0)
        let finalHead = final
        let l1 = list1;
        let l2 = list2;
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                final.next = l1
                l1 = l1.next
            } else {
                final.next = l2
                l2 = l2.next;
            }
            final = final.next
        }
        if (l1 != null) {
            final.next = l1
        }
        else if (l2 != null) {
            final.next = l2
        }
        return finalHead.next;
    }
}
