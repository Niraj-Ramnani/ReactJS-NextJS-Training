"use client";

import { useState } from "react";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
};

type FilterUsersProps = {
    users: User[];
};

export default function FilterUser({ users }: FilterUsersProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredUsers = users.filter((user) => {
        return user.name
            .toLocaleLowerCase()
            .includes(searchTerm.toLocaleLowerCase());
    });

    return (
        <div className="space-y-4">
            <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            />

            <ul className="space-y-2 text-left">
                {filteredUsers.map((user) => (
                    <li
                        key={user.id}
                        className="p-3 bg-white rounded-md border text-gray-700 hover:bg-gray-50"
                    >
                        {user.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}