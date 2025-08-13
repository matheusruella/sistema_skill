DROP TABLE IF EXISTS usuario_skills;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS usuarios;

DROP SEQUENCE IF EXISTS seq_usuario_skills;
DROP SEQUENCE IF EXISTS seq_skills;
DROP SEQUENCE IF EXISTS seq_usuarios;

CREATE SEQUENCE seq_usuarios START 1;
CREATE SEQUENCE seq_skills START 1;
CREATE SEQUENCE seq_usuario_skills START 1;

CREATE TABLE usuarios (
    id BIGINT PRIMARY KEY DEFAULT nextval('seq_usuarios'),
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);

CREATE TABLE skills(
    id BIGINT PRIMARY KEY DEFAULT nextval('seq_skills'),
    nome VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    imagem_url TEXT NOT NULL
);

CREATE TABLE usuario_skills(
    id BIGINT PRIMARY KEY DEFAULT nextval('seq_usuario_skills'),
    usuario_id BIGINT NOT NULL,
    skill_id BIGINT NOT NULL,
    level VARCHAR(50) NOT NULL,
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_skills FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

INSERT INTO skills (nome, descricao, imagem_url) values
('Java','Linguagem de programação robusta','https://images.seeklogo.com/logo-png/15/1/java-logo-png_seeklogo-158094.png'),
('React','Biblioteca JS para construção de interfaces','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqEhN2Nk4_i8uc8QTunpCv_UAsEpJU2sFVTa2z8H6uFIruimJcpEreF7wJs7kqxiAjDUs&usqp=CAU'),
('Spring Boot', 'Framework Java para criação de APIs REST','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj9i0HBomVepR6AMsmIrZAuU1MOBwWiEtAtA&s'),
('PostgreSQL','Banco de dados relacional avançado','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1XgPMnOBg1rSJ_m3dJdlaocE8xImU8RnK0A&s'),
('Python', 'Linguagem de programação de alto nível e propósito geral','https://logodownload.org/wp-content/uploads/2019/10/python-logo-2.png'),
('Node.js', 'Ambiente de tempo de execução JavaScript para back-end','https://www.clipartmax.com/png/middle/87-879058_formation-node-js-node-js-logo-vector.png'),
('Docker', 'Plataforma para empacotar e executar aplicações em contêineres','https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/97_Docker_logo_logos-512.png'),
('AWS', 'Serviços de computação em nuvem da Amazon','https://logos-world.net/wp-content/uploads/2021/08/Amazon-Web-Services-AWS-Logo.png'),
('Git', 'Sistema de controle de versão distribuído','https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png'),
('Kubernetes', 'Sistema de orquestração de contêineres','https://download.logo.wine/logo/Kubernetes/Kubernetes-Logo.wine.png'),
('Vue.js', 'Framework progressivo para construção de interfaces de usuário','https://upload.wikimedia.org/wikipedia/commons/f/f1/Vue.png'),
('Angular', 'Framework para construção de aplicações web e SPA','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTHBSqCxNkw0U4RvwK62CKhWK4VT2xVSQ1sQ&s'),
('C#', 'Linguagem de programação de propósito geral, orientada a objetos','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSINqhiak1H6d-093gcthKU_m-h_yPmfnRECA&s'),
('Kotlin', 'Linguagem de programação multiplataforma, estaticamente tipada','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReM6IJXV7wJWez_L62pBoZrxb6R6u9WmnQbg&s'),
('MongoDB', 'Banco de dados NoSQL baseado em documentos','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6buvmZ9rmVminm8LgeEdi7bRt6_4Q-3m6XA&s'),
('HTML5', 'Linguagem de marcação para a World Wide Web','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy0PMVG5QHUNpx6JuME6culzFCi6_XcdRRdg&s'),
('CSS3', 'Linguagem de folhas de estilo para estilizar documentos web','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsdkyGzhe24VdGQV7ZenCqeSLtxGFvRmXbzg&s');