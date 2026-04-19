import { Button } from "@heroui/react";


const HeroPage = () => {
    return (
        <div className=" text-center">
            <h2>Hero Page</h2>
            <Button>Hero Button</Button>
            <Button variant="secondary">Hero Button</Button>
            <Button variant="outline">Hero Button</Button>
        </div>
    );
};

export default HeroPage;