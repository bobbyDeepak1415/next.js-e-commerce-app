

const users=[
        {id:1,name:"bobby",email:"bobby.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:2,name:"deepak",email:"deepak.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:3,name:"Leo",email:"leo.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
        {id:4,name:"King",email:"king.deepak@gmail.com",bio:"Loem ipsum dolor sit amet consectetur adipisicing elit. Provident, corporis!"},
    ]

    type ProfilePageProps={
        params:Promise<{name:string}>
    }

    export default async function ProfilePage({params}:ProfilePageProps){
       
        const pageparams=await params

const username=pageparams.name

const user=users.find((user)=>user.name.toLowerCase()===username.toLowerCase())


if(!user){
    return <h2>User not found</h2>
}

        return (
            <div>
                <h2>This is {user.name}'s' profile</h2>
                <p>This is {user.name}'s bio: {user.bio}</p>
            </div>
        )
    }