import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #e9e9e9;
  padding: 20px;
`;

export const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 20px;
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
  border: 1px solid #ccc;
  margin-bottom: 15px;
`;

export const ShowPasswordButton = styled.TouchableOpacity`
  padding: 12px;
`;

export const ShowPasswordText = styled.Text`
  color: #555;
  font-size: 14px;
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

export const LoginLinkButton = styled.TouchableOpacity`
  margin-top: 15px;
`;

export const LoginLinkText = styled.Text`
  color: #1976d2;
  font-size: 16px;
  text-decoration-line: underline;
`;