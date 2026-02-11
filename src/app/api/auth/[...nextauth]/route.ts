import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const users = [
    { name: 'Nayem', password: '1234'},
    { name: 'Hajifa', password: '1234'},
    { name: 'Ahmed', password: '1234'}
];

export const authOptions = {
    // Configure one or more authentication providers
    providers: [
        CredentialsProvider({
            // The name to display on the sign in form (e.g. 'Sign in with...')
            name: 'Credentials',
            credentials: {
                username: { label: "Username", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials, req) {
                // custom logic to validate user
                const { username, password } = credentials;
                console.log(username, password)
                const user = users.find(u => u.name === username);
                if(!user) return null;
                const isPasswordMatch = user.password === password;
                if(isPasswordMatch){
                    return user;
                }
                // Return null if user data could not be retrieved
                return null
            }
        })
        // ...add more providers here
    ],
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }