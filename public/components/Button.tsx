interface ButtonProps {
    webLink: string,
    label: string
}

export default function Button(props: ButtonProps)
{
    return (
        <a href={props.webLink} className="w-full md:w-80 min-h-full py-3 bg-button-color mb-4 rounded-xl hover:bg-green hover:text-black transition-colors">
            {props.label}
        </a>
    );
}
