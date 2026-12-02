-- codigo kaynã e kauan


CREATE TABLE login (
    id_sessao SERIAL PRIMARY KEY,
    id_cliente INT NOT NULL,
    token CHAR(64) UNIQUE NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expiracao TIMESTAMP,
 
    FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente)
);

CREATE TABLE agencia (
    id_agencia SERIAL PRIMARY KEY,
    numero CHAR(4) UNIQUE NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
 
CREATE TABLE tipo_operacao (
    tipo_operacao SERIAL PRIMARY KEY,
    codigo VARCHAR(12) UNIQUE NOT NULL
);

CREATE TABLE cliente (
    id_cliente SERIAL PRIMARY KEY,
    cpf CHAR(11) UNIQUE NOT NULL,
    email VARCHAR(125) UNIQUE NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE conta (
    id_conta SERIAL PRIMARY KEY,
    id_cliente INT UNIQUE NOT NULL,
    id_agencia INT NOT NULL,
    numero CHAR(9) UNIQUE NOT NULL, 
    saldo DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    criada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),
 
    FOREIGN KEY (id_agencia)
        REFERENCES agencia(id_agencia),
 
    CHECK (saldo >= 0)
);



CREATE TABLE operacao (
    id_operacao SERIAL PRIMARY KEY,    
    tipo_operacao INT NOT NULL,
    id_conta INT NOT NULL,
    id_transferencia INT UNIQUE,
    valor DECIMAL(15,2) NOT NUUL,
    saldo_apos DECIMAL(15,2) NOT NULL,
    descricao VARCHAR(255),
    realizada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    FOREIGN KEY (tipo_operacao)
        REFERENCES tipo_operacao(tipo_operacao),
 
    FOREIGN KEY (id_conta)
        REFERENCES conta(id_conta),
 
    FOREIGN KEY (id_transferencia)
        REFERENCES transferencia(id_transf),
 
    CHECK (valor > 0),
 
    CHECK (saldo_apos >= 0)
);

CREATE TABLE favorito (
    id_fav SERIAL PRIMARY KEY,
    id_cliente INT NOT NULL,
    id_conta INT NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),
 
    FOREIGN KEY (id_conta)
        REFERENCES conta(id_conta),
 
    UNIQUE (id_cliente, id_conta)
);

CREATE TABLE transferencia (
    id_transf SERIAL PRIMARY KEY,
    id_conta_origem INT NOT NULL,
    id_conta_destino INT NOT NULL,
    valor DECIMAL(15,2) NOT NULL,
    descricao VARCHAR(255),
    realizada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 
    FOREIGN KEY (id_conta_origem)
        REFERENCES conta(id_conta),
 
    FOREIGN KEY (id_conta_destino)
        REFERENCES conta(id_conta),
 
    CHECK (valor > 0),
 
    CHECK (id_conta_origem <> id_conta_destino)
);