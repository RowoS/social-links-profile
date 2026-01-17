import Button from "./Button";

export default function ButtonLinks() {

    return (
        <>
            <div className="flex flex-col justify-center items-center text-primary-text text-sm font-semibold">
                <Button webLink="https://github.com/" label="GitHub"/>
                <Button webLink="https://www.frontendmentor.io/home" label="Frontend Mentor" />
                <Button webLink="https://www.linkedin.com" label="LinkedIn" />
                <Button webLink="https://x.com/" label="Twitter" />
                <Button webLink="https://www.instagram.com/" label="Instagram" />
            </div>
        </>
    );
}