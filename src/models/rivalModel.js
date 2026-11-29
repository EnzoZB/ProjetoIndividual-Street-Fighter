var database = require("../database/config");

function buscarKpiMaiorFregues(idUsuarioLogado) {
    var instrucaoSql = `
        SELECT u.nickname AS nomeFregues, COUNT(l.id) AS totalPartidasRival,
           SUM(CASE 
           WHEN l.resultado = 'Vitória' THEN 1 
           ELSE 0 
           END) AS totalVitoriasRival
        FROM luta l
             JOIN usuario u 
                  ON l.fkRival = u.id 
        WHERE l.fkUsuario = ${idUsuarioLogado}
        GROUP BY u.nickname
        ORDER BY totalVitoriasRival DESC
        LIMIT 1;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarKpiTotalRivais(idUsuarioLogado) {
    var instrucaoSql = `
        SELECT COUNT(DISTINCT fkRival)  AS totalRivais, COUNT(id) AS totalPartidas
        FROM luta
        WHERE fkUsuario = ${idUsuarioLogado};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarKpiPiorAlgoz(idUsuarioLogado) {
    var instrucaoSql = `
        SELECT u.nickname AS nomeAlgoz, COUNT(l.id) AS totalPartidasRival,
           SUM(CASE 
           WHEN l.resultado = 'Derrota' THEN 1 
           ELSE 0 
           END) AS totalDerrotasRival
        FROM luta l
             JOIN usuario u 
                  ON l.fkRival = u.id 
        WHERE l.fkUsuario = ${idUsuarioLogado}
        GROUP BY u.nickname
        ORDER BY totalDerrotasRival DESC
        LIMIT 1;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarTop5Rivais(idUsuarioLogado) {
    var instrucaoSql = `
    SELECT u.nickname AS 'nomeRivais', COUNT(l.id) AS 'totalPartidasRival'
    FROM usuario u
         JOIN luta l 
              ON l.fkRival = u.id
    WHERE l.fkUsuario = ${idUsuarioLogado}
    GROUP BY u.nickname
    ORDER BY totalPartidasRival DESC
    LIMIT 5;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarTop5RivaisBarras(idUsuarioLogado) {
    var instrucaoSql = `
    SELECT u.nickname AS 'nomeRivais',
    SUM(CASE 
       WHEN l.resultado = 'Derrota' THEN 1 
       ELSE 0 
    END) AS totalDerrotasRival,
    SUM(CASE 
       WHEN l.resultado = 'Vitória' THEN 1 
       ELSE 0 
    END) AS totalVitoriasRival
    FROM usuario u
         JOIN luta l 
              ON l.fkRival = u.id
    WHERE l.fkUsuario = ${idUsuarioLogado}
    GROUP BY u.nickname
    ORDER BY COUNT(l.id) DESC
    LIMIT 5;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);

}

module.exports = {
    buscarKpiMaiorFregues,
    buscarKpiTotalRivais,
    buscarKpiPiorAlgoz,
    buscarTop5Rivais,
    buscarTop5RivaisBarras
};