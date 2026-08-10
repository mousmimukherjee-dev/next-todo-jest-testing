import Addtask from "@/app/components/AddTask/Addtask";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { input } from "@testing-library/user-event/dist/cjs/event/input.js";

jest.mock("uuid", () => {
  return {
    v4: jest.fn(() => "fakeId"),
  };
});

jest.mock("")

describe("should render task here", () => {
  const user = userEvent.setup();

  test("input should work", () => {
    render(<Addtask />);

    const inputValue = screen.getByTestId("task");
    expect(inputValue).toBeInTheDocument();
  });

  test("input should accept  text", async () => {
    const mockValue = "mousumi";

    render(<Addtask />);

    const inputValue = screen.getByTestId("task");

    await user.type(inputValue, mockValue);

    expect(inputValue).toHaveValue(mockValue);
  });

  test("Add button should add the task", () => {
    render(<Addtask />);

    const addTask = screen.getByRole("button");

    expect(addTask).toBeInTheDocument();
    fireEvent.click(addTask);
  });

  test("should render ToDos component here", async () => {
    render(<Addtask />);

    const inputValue = screen.getByTestId("task");
    const button = screen.getByRole("button");

    await user.type(inputValue, "BuyMilk");

    await user.click(button);

    expect(screen.getByText("BuyMilk")).toBeInTheDocument();
  });

  test("add button should add the task and delete button should delete the task", async()=>{

    render(<Addtask />)

    const inputVal = screen.getByTestId("task")
    const button = screen.getByRole("button",{

      name:/add/i
    })

    await user.type(inputVal,"learn jest")
    await user.click(button)

    expect(await screen.findByText("learn jest")).toBeInTheDocument()

    const buttonDel = screen.getByRole("button",{

      name: /Delete task/i
    })

    await user.click(buttonDel)
    expect(screen.queryByText("learn jest")).not.toBeInTheDocument()
  })
});
