import React from "react";
import {render,screen} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect'; //delay check,not instant bcz it may take time to load data
import Hero from "../landing_page/home/Hero";

// test suites
// to make multiple or single test cases

describe('Hero Component',()=>{
    test('renders hero image',()=>{
        render(<Hero/>);
        const heroImage=screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument(); //means it should be visible on screen
        expect(heroImage).toHaveAttribute("src","/images/homeHero.png")//to identify uniquely
         
    });

    test("renders signup button",()=>{
        render(<Hero/>);
        const signupButton=screen.getByRole("button",{name:"Signup Now"})
        expect(signupButton).toBeInTheDocument();
        expect(signupButton).toHaveClass("btn-primary");
    });
});