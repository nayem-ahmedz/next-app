import LoginButton from "../ui/buttons/LoginButton";

export default function NextAuth() {
    return (
        <div className="flex flex-col gap-4 justify-center items-center">
            <h2 className="text-2xl mt-4">Login Now using Next Auth</h2>
            <div>
                <LoginButton />
            </div>
        </div>
    );
}