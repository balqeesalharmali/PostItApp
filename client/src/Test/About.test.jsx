import { describe, it, expect } from "vitest";
import { render,screen } from "@testing-library/react";
import About from "../Components/About";
import React from "react";

describe("About",()=>
{
    it("Should render the About Components",()=>{
        render(<About/>);
        const aboutEle = screen.getByRole("heading",{level:1});
        expect(aboutEle).toBeDefined();
    });
    it("Should have the text about",()=>{
        render(<About/>);
        const text = screen.queryByText(/about/i);
        expect(text).toBeDefined();
    });
    it("Should have the image",()=>{
        render(<About/>);
        const image = screen.getByAltText('devimage');
        expect(image).toBeDefined();
    });
    it("Should render the developer image",()=>{
        render(<About/>);
        const image = screen.getByRole('img');
        expect(image).toBeDefined();
    });
    it("Should have the correct alt attribute",()=>{
        render(<About/>);
        const image = screen.getByRole('img');
        expect(image.getAttribute("alt")).toBe("devimage");
    });
     it("Should have the correct css class",()=>{
        render(<About/>);
        const image = screen.getByRole('img');
        expect(image.classList.contains("userImage")).toBe(true);
    });
     it("Should display the correct button text",()=>{
        render(<About/>);
        const button = screen.getByRole("button");
        expect(button.textContent).toBe("Contact developer");
    });
    it("Should have the heading attribute align",()=>{
        render(<About/>);
        const head = screen.getByRole("heading",{level:1});
        expect(head.getAttribute("align")).toBe("center");
    });
    
});
