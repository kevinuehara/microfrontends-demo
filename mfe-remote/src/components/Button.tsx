export interface ButtonProps {
    label: string;
    theme: 'primary' | 'secondary';
}

const Button = ({ label, theme }: ButtonProps) => {
    const style = {
        padding: '15px 25px',
        background: theme === 'primary' ? 'green' : 'gray',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    };
    return (
        <button style={style}>
            {label} ({theme})
        </button>
    );
};

export default Button;