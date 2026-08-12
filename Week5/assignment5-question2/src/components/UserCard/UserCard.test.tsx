import {
    render,
    screen,
} from "@testing-library/react";

import UserCard from "./UserCard";

describe("UserCard Component", () => {
    const mockUser = {
        id: 1,
        name: "Niraj",
        email: "neeraj@example.com",
        role: "Junior Software Engineer",
    };

    test("should render user information correctly", () => {
        
        render(<UserCard user={mockUser} />);

        
        expect(
            screen.getByText("Niraj")
        ).toBeInTheDocument();

        expect(
            screen.getByText("neeraj@example.com")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Junior Software Engineer")
        ).toBeInTheDocument();
    });
});