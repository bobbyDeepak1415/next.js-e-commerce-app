1. reusable component Card (passed props from global page.tsx)-

2.app routing(nav bar in layout.tsx,multiple routes)-

3.client components Button and filterusers-

4.loading component for local and global-

5.dynamic routes(multiple routes and nested routes)-


6.server actions (functions that are called by the user on client side but are executed on the server side.next js keeps a public api open,and using this api we can call these actions)needs authentication though
 
 
 
 
 
 
 const users=[
        {id:1,name:"bobby",email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:2,name:"deepak",email:"deepak.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:3,name:"Leo",email:"leo.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:4,name:"King",email:"king.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
    ]


<!-- 1. One simple auth component with an array of objects with names and emails and passwords

2. Server action to fetch products on the server side

3. Products page with filter products feature

4. Cart and total amount feature

5. Also dynamic routes for each product 

6. Card component 

7. Button component for all purposes 

8. Global loading component 

9. Security for the cart items info -->