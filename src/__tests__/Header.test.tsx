import { Header } from "@/app/components/Header/Header"
import{render , screen} from "@testing-library/react"


describe("should render logo in the header",()=>{

  test("logo should render in the header",()=>{

    render(<Header />)

    const logoImage = screen.getByRole("img",{

      name: /task manager logo/i
    })

    expect(logoImage).toBeInTheDocument()
    expect(logoImage).toHaveAttribute("alt", "task manager logo")
  })
})