Is task ma ma ny string ko reverse krny ky 3 different methods use kiye.
Pehle ma ny decrementing loop method use kiya jis ma string ky last index sy loop start kiya aur har character ko reverse string ma add kiya.
Dusry method ma recursion use ki, jis ma function apny aap ko call krta ha aur string ka pehla character last ma add hota jata ha. 
Teesry method ma split() aur reduce() use kiya, jis ma string ko pehle array ma convert kiya aur phir reduce() ki help sy reverse string banai.
Is ky baad ma ny palindrome challenge bhi complete kiya jis ma original aur reverse string ko compare kr ky true ya false print kiya.

Performance comparison ma teeno methods ki time complexity **O(n)** ha, yani teeno string ko aik hi dafa process krty hain.
Lekin long strings ma decrementing loop method zyada simple aur fast mana jata ha.
Recursion ma call stack ki wajah sy extra memory use hoti ha, is liye bohat lambi strings ma ye itna efficient nahi hota. 
split() aur reduce() method ka code chhota aur readable ha, lekin ye built-in methods use krta ha aur array bnany ki wajah sy extra memory bhi use hoti ha.
