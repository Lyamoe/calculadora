import styled from "styled-components";

export const InputContainer = styled.div`
  width: 100%;
  height: 6rem;
  background-color: #ddd;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  border-radius: 10px;

  input {
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    background-color: transparent;
    color: #333;
    text-align: right;
    padding: 0 1rem;
    font-size: 2rem;
    font-family: "Roboto", sans-serif;
  }

  input:focus,
  input:active {
    border: none;
    outline: none;
    box-shadow: none;
  }
`;
