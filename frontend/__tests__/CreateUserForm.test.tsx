import { fireEvent, render, screen } from "@testing-library/react";
import axios from "axios";
import CreateUserForm from "../src/components/users/CreateUserForm";

jest.mock("axios");

describe("CreateUserForm", () => {
  test("should handle form submission successfully", async () => {
    const mockResponse = { data: { message: "User created successfully" } };
    (axios.post as jest.Mock).mockResolvedValueOnce(mockResponse);

    render(<CreateUserForm />);

    const empty = screen.getAllByDisplayValue("");
    empty.forEach((input) => {
      input.getAttribute("id") === "username"
        ? fireEvent.change(input, { target: { value: "testuser" } })
        : input.getAttribute("id") === "password"
          ? fireEvent.change(input, { target: { value: "password123" } })
          : input.getAttribute("id") === "email" && fireEvent.change(input, { target: { value: "test@example.com" } });
    });

    const submitButton = screen.getByRole("button", { name: "Create" });

    fireEvent.click(submitButton);

    expect(axios.post).toHaveBeenCalledWith("/api/users", {
      email: "test@example.com",
      username: "testuser",
      password: "password123",
    });

    await screen.findByText("User created successfully");
  });
});
