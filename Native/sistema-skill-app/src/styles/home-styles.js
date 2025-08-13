import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: #f0f2f5;
  padding: 20px;
`;

export const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

export const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #34495e;
`;

export const LogoutButton = styled.TouchableOpacity`
  background-color: #e74c3c;
  padding: 10px 20px;
  border-radius: 8px;
`;

export const LogoutText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

export const AddSkillButton = styled.TouchableOpacity`
  background-color: #2ecc71;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
 margin-bottom: 20px;
  align-self: center;
  width: 90%;
`;

export const AddSkillText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
`;

export const Card = styled.View`
  background-color: #fff;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 15px;
  flex-direction: row;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  elevation: 5; 
`;

export const SkillImage = styled.Image`
  width: 60px;
  height: 60px;
  border-radius: 30px;
  margin-right: 15px;
`;

export const SkillDetails = styled.View`
  flex: 1;
`;

export const SkillNome = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
`;

export const SkillDescricao = styled.Text`
  font-size: 14px;
  color: #7f8c8d;
  margin-top: 5px;
`;

export const SkillLevl = styled.Text`
  font-size: 14px;
  color: #3498db;
  font-weight: bold;
  margin-top: 5px;
`;

export const EmptyMessage = styled.Text`
  text-align: center;
  font-size: 16px;
  color: #7f8c8d;
  margin-top: 50px;
`;

export const ModalContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
`;

export const ModalContent = styled.View`
  background-color: #fff;
  padding: 25px;
  border-radius: 10px;
  width: 80%;
  align-items: center;
`;

export const ModalTitle = styled.Text`
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 20px;
  text-align: center;
`;

export const ModalButton = styled.TouchableOpacity`
  background-color: #3498db;
  padding: 12px;
  border-radius: 8px;
  margin-top: 10px;
  width: 100%;
  align-items: center;
`;

export const ModalButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;


export const PickerStyle = {
  backgroundColor: "#fff",
  width: "100%",
  marginBottom: 15,
  borderRadius: 8,
};