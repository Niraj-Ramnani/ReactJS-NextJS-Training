import FilterUser from "@/components/FilterUser";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
};

export default async function UserDetails() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users: User[] = await response.json();

    return (
        <main className="max-w-2xl mx-auto p-6 bg-gray-50 rounded-lg text-center space-y-3">
            <h1 className="text-2xl font-bold text-gray-800">User Details Page</h1>
            <p className="text-gray-600">This is the user details page of the application.</p>
            <FilterUser users={users} />
        </main>
    );
}