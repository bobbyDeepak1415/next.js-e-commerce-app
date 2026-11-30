

const users=[
        {id:1,name:"bobby",age:20,email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:1,name:"bobby",age:30,email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:1,name:"bobby",age:40,email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:2,name:"deepak",age:40,email:"deepak.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:3,name:"Leo",age:23,email:"leo.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:4,name:"King",age:45,email:"king.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
    ]

    type ProfilePageProps={
        params:Promise<{name:string,age:number}>
    }

    export default async function ProfilePage({params}:ProfilePageProps){
       
        const pageparams=await params

const username=pageparams.name
const userage=pageparams.age

const user=users.find((user)=>user.name.toLowerCase()===username.toLowerCase() && user.age.toString()===userage.toString())


if(!user){
    return <h2>User not found</h2>
}

        return (
            <div>
                <h2>This is {user.name}'s' profile</h2>
                <p>This is {user.name}'s bio: {user.bio}</p>
                <p>{user.age} is his age</p>
            </div>
        )
    }