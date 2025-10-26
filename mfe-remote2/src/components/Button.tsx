export interface ButtonProps {
    label: string;
    theme: 'primary' | 'secondary';
}

const Button = ({ label, theme }: ButtonProps) => {
    const style = {
        padding: '15px 25px',
        background: theme === 'primary' ? 'red' : 'blue',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    };
    return (
        <button style={style}>
            MFE Remote 2: {label} ({theme})
        </button>
    );
};

export default Button;