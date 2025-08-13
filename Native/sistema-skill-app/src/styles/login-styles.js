import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #e9e9e9;
  padding: 20px;
`;

export const Input = styled.TextInput`
  width: 100%;
  padding: 12px;
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 16px;
  `;

export const PasswordContainer = styled.View`
  flex-direction: row;
  align-items: center;
  width: 100%;
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 15px;
`;

export const ShowPasswordButton = styled.TouchableOpacity`
  padding: 12px;
`;

export const ShowPasswordText = styled.Text`
  color: #555;
  font-size: 14px;
`;

export const CheckBoxContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  margin-left: 5px;
  margin-bottom: 15px;
`;

export const CheckBox = styled.Text`
  font-size: 20px;
  margin-right: 8px;
`;

export const CheckBoxLabel = styled.Text`
  font-size: 14px;
  color: #555;
`;

export const Button = styled.TouchableOpacity`
  width: 100%;
  background-color: #1976d2;
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  margin-top: 10px;
`;

export const ButtonText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
`;

export const RegisterButton = styled.TouchableOpacity`
  width: 100%;
  background-color: #555;
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  margin-top: 10px;
`;

export const RegisterText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
`;