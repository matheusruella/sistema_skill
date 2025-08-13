import styled from "styled-components";

export const Container = styled.div`
  background-color: #121212;
  color: #e0e0e0;
  min-height: 100vh;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #333;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #f5f5f5;
  letter-spacing: 1px;
`;

export const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  
  &.logout-button {
    background-color: #dc3545;
    color: #fff;
    &:hover {
      background-color: #c82333;
      box-shadow: 0 4px 8px rgba(220, 53, 69, 0.4);
    }
  }
  
  &.update-button {
    background-color: #007bff;
    color: #fff;
    &:hover {
      background-color: #0056b3;
      box-shadow: 0 4px 8px rgba(0, 123, 255, 0.4);
    }
  }

  &.delete-button {
    background-color: #6c757d;
    color: #fff;
    &:hover {
      background-color: #5a6268;
      box-shadow: 0 4px 8px rgba(108, 117, 125, 0.4);
    }
  }

  &.add-button {
    background-color: #28a745;
    color: #fff;
    width: 100%;
    &:hover {
      background-color: #218838;
      box-shadow: 0 4px 8px rgba(40, 167, 69, 0.4);
    }
  }

  &.save-button {
    background-color: #6f42c1;
    color: #fff;
    &:hover {
      background-color: #5f37a6;
      box-shadow: 0 4px 8px rgba(111, 66, 193, 0.4);
    }
  }

  &.cancel-button {
    background-color: #6c757d;
    color: #fff;
    &:hover {
      background-color: #5a6268;
      box-shadow: 0 4px 8px rgba(108, 117, 125, 0.4);
    }
  }
`;

export const MainContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 2rem;
  width: 100%;
  
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

export const SkillsSection = styled.section`
  flex: 2;
`;

export const AddSkillSection = styled.section`
  flex: 1;
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;

  @media (max-width: 1024px) {
    width: 100%;
    margin-top: 2rem;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: #f5f5f5;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #6f42c1;
  display: inline-block;
`;

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  width: 100%;
`;

export const SkillCard = styled.div`
  background-color: #1e1e1e;
  border: 1px solid #333;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  }
`;

export const SkillImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
`;

export const SkillDetails = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 0.5rem;
`;

export const SkillName = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #e0e0e0;
  text-align: center;
`;

export const SkillDescription = styled.p`
  font-size: 0.9rem;
  color: #b0b0b0;
  text-align: center;
  max-width: 200px;
  min-height: 40px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SkillLevelGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  label {
    font-size: 1rem;
    color: #b0b0b0;
  }
`;

export const SkillLevelInput = styled.input`
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #444;
  background-color: #2a2a2a;
  color: #fff;
  width: 80px;
  text-align: center;
  transition: border-color 0.3s ease;
  &:focus {
    outline: none;
    border-color: #6f42c1;
  }
`;

export const SkillActions = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
`;

export const NoSkillsMessage = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: #b0b0b0;
  margin-top: 2rem;
  grid-column: 1 / -1;
`;

export const ModalContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
`;

export const ModalContent = styled.div`
  background-color: #1e1e1e;
  color: #e0e0e0;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5);
  width: 100%;
  max-width: 450px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
`;

export const FormSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #444;
  background-color: #2a2a2a;
  color: #e0e0e0;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  appearance: none;
  &:focus {
    outline: none;
    border-color: #6f42c1;
  }
`;

export const FormInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #444;
  background-color: #2a2a2a;
  color: #e0e0e0;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  &:focus {
    outline: none;
    border-color: #6f42c1;
  }
  &::placeholder {
    color: #888;
  }
`;