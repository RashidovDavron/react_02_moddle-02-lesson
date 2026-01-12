import styled from "styled-components";

const StyledButton = styled.button`
    padding: 10px 20px;
    border-radius: 12px;
    outline: none;
    font-weight: bold;

    &:hover{
        transform: translateY(-4px);
    }

    span{
        margin-left: 4px;
        padding: 4px 7px;
        border-radius: 6px;
        background-color: green;
        font-size: 13px;
    }

    ${(props) => {
        switch (props.type) {
            case "primary":
                return `
                background-color: #0da2ff;
                span{
                background-color: yellow;
                }
                `;
                break;

            case "success":
                return `
                background-color: green;
                span{
                background-color: red;
                }
                `;
                break;

            case "danger":
                return `
                background-color: red;
                span{
                background-color: white;
                }
                `;
                break;

            default: return ` background-color: grey;`
        }
    }



    }


`;


export default StyledButton;