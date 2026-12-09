/* ============================================================
   POLITICS 27 — vagas de e-mail por trimestre
   Cada turno tem 2 ou 3 vagas. Cada vaga tem 5 variantes.
   A seed escolhe 1 variante por vaga; chegam 2 ou 3 e-mails.
   ============================================================ */

const EMAIL_SLOTS = [
  /* ---------- 2027 ---------- */
  { turn: 0, id: 'ti', label: 'Tecnologia', variants: ['ti', 't0_ti_impressora', 't0_ti_senha', 't0_ti_backup', 't0_ti_servidor'] },
  { turn: 0, id: 'chuva', label: 'Defesa Civil', variants: ['chuvas_2027', 't0_chuva_radar', 't0_chuva_encosta', 't0_chuva_verba', 't0_chuva_abrigo'] },
  { turn: 0, id: 'carnaval', label: 'Turismo', variants: ['carnaval_2027', 't0_carnaval_bloco', 't0_carnaval_seguranca', 't0_carnaval_verba', 't0_carnaval_imprensa'] },

  { turn: 1, id: 'orcamento', label: 'Orçamento', variants: ['orcamento_2027', 't1_orcamento_emendas', 't1_orcamento_servidores', 't1_orcamento_divida', 't1_orcamento_royalties'] },
  { turn: 1, id: 'propag', label: 'Propag', variants: ['propag_2027', 't1_propag_educacao', 't1_propag_meta', 't1_propag_auditoria', 't1_propag_prazo'] },

  { turn: 2, id: 'trens', label: 'Trens', variants: ['trens_2027', 't2_trens_japeri', 't2_trens_belford', 't2_trens_metro', 't2_trens_barca'] },
  { turn: 2, id: 'servidores', label: 'Servidores', variants: ['greve_2027', 't2_servidores_saude', 't2_servidores_pm', 't2_servidores_lixo', 't2_servidores_fazenda'] },

  { turn: 3, id: 'decimo', label: '13º salário', variants: ['decimo_2027', 't3_decimo_parcelado', 't3_decimo_emprestimo', 't3_decimo_fornecedor', 't3_decimo_folha'] },
  { turn: 3, id: 'reveillon', label: 'Réveillon', variants: ['reveillon_2027', 't3_reveillon_seguranca', 't3_reveillon_palco', 't3_reveillon_bares', 't3_reveillon_imprensa'] },

  /* ---------- 2028 ---------- */
  { turn: 4, id: 'chuva', label: 'Chuvas', variants: ['chuvas_2028', 't4_chuva_serra', 't4_chuva_baixada', 't4_chuva_lagos', 't4_chuva_sul'] },
  { turn: 4, id: 'saneamento', label: 'Saneamento', variants: ['baixada_saneamento', 't4_saneamento_esgoto', 't4_saneamento_agua', 't4_saneamento_lixo', 't4_saneamento_concessao'] },
  { turn: 4, id: 'saude', label: 'Saúde', variants: ['t4_saude_fila', 't4_saude_hospital', 't4_saude_vacina', 't4_saude_servidores', 't4_saude_ambulancia'] },

  { turn: 5, id: 'orcamento', label: 'Orçamento', variants: ['orcamento_2028', 't5_orcamento_corte', 't5_orcamento_emenda', 't5_orcamento_previdencia', 't5_orcamento_receita'] },
  { turn: 5, id: 'propag', label: 'Propag', variants: ['propag_2028', 't5_propag_revisao', 't5_propag_educacao', 't5_propag_suspensao', 't5_propag_parcela'] },

  { turn: 6, id: 'servidores', label: 'Servidores', variants: ['greve_2028', 't6_servidores_professores', 't6_servidores_saude', 't6_servidores_pm', 't6_servidores_administrativo'] },
  { turn: 6, id: 'acu', label: 'Porto do Açu', variants: ['acu_2028', 't6_acu_licenca', 't6_acu_pescadores', 't6_acu_emprego', 't6_acu_royalty'] },

  { turn: 7, id: 'decimo', label: '13º salário', variants: ['decimo_2028', 't7_decimo_parcela', 't7_decimo_banco', 't7_decimo_fornecedor', 't7_decimo_greve'] },
  { turn: 7, id: 'cpi', label: 'CPI', variants: ['cpi_milicia', 't7_cpi_transporte', 't7_cpi_saude', 't7_cpi_obra', 't7_cpi_depoimento'] },

  /* ---------- 2029 ---------- */
  { turn: 8, id: 'chuva', label: 'Chuvas', variants: ['chuvas_2029', 't8_chuva_serra', 't8_chuva_baixada', 't8_chuva_niteroi', 't8_chuva_sul'] },
  { turn: 8, id: 'baia', label: 'Baía', variants: ['baia_2029', 't8_baia_esgoto', 't8_baia_pescador', 't8_baia_empresa', 't8_baia_fiscal'] },
  { turn: 8, id: 'saude', label: 'Saúde', variants: ['saude_2029', 't8_saude_fila', 't8_saude_dengue', 't8_saude_hospital', 't8_saude_vacina'] },

  { turn: 9, id: 'base', label: 'Base política', variants: ['vice_2029', 'brasilia_2029', 't9_base_emendas', 't9_base_cargos', 't9_base_senado'] },
  { turn: 9, id: 'orcamento', label: 'Orçamento', variants: ['orcamento_2029', 't9_orcamento_royalties', 't9_orcamento_corte', 't9_orcamento_servidor', 't9_orcamento_investimento'] },
  { turn: 9, id: 'royalties', label: 'Royalties', variants: ['royalties_2029', 't9_royalties_barril', 't9_royalties_fundo', 't9_royalties_municipios', 't9_royalties_petroleo'] },

  { turn: 10, id: 'trens', label: 'Trens', variants: ['trens_2029', 't10_trens_acidente', 't10_trens_estacao', 't10_trens_metro', 't10_trens_barca'] },
  { turn: 10, id: 'trabalho', label: 'Trabalho', variants: ['greve_2029', 't10_trabalho_professores', 't10_trabalho_saude', 't10_trabalho_pm', 't10_trabalho_lixo'] },
  { turn: 10, id: 'integridade', label: 'Integridade', variants: ['escandalo_2029', 'pf_aviso', 't10_integridade_delacao', 't10_integridade_auditoria', 't10_integridade_contrato'] },

  { turn: 11, id: 'decimo', label: '13º salário', variants: ['decimo_2029', 't11_decimo_parcelado', 't11_decimo_banco', 't11_decimo_fornecedor', 't11_decimo_folha'] },
  { turn: 11, id: 'milicia', label: 'Milícia', variants: ['milicia_2029', 't11_milicia_operacao', 't11_milicia_inteligencia', 't11_milicia_bairro', 't11_milicia_verba'] },
  { turn: 11, id: 'campanha', label: 'Campanha', variants: ['campanha_2029', 't11_campanha_alianca', 't11_campanha_pesquisa', 't11_campanha_evento', 't11_campanha_verba'] },

  /* ---------- 2030 ---------- */
  { turn: 12, id: 'chuva', label: 'Chuvas', variants: ['chuvas_2030', 't12_chuva_serra', 't12_chuva_baixada', 't12_chuva_lagos', 't12_chuva_niteroi'] },
  { turn: 12, id: 'aliancas', label: 'Alianças', variants: ['aliancas_2030', 't12_aliancas_partido', 't12_aliancas_prefeito', 't12_aliancas_senado', 't12_aliancas_vice'] },
  { turn: 12, id: 'baia', label: 'Baía', variants: ['baia_2030', 't12_baia_obra', 't12_baia_peixe', 't12_baia_empresa', 't12_baia_fiscal'] },

  { turn: 13, id: 'orcamento', label: 'Orçamento', variants: ['orcamento_2030', 't13_orcamento_corte', 't13_orcamento_emenda', 't13_orcamento_previdencia', 't13_orcamento_receita'] },
  { turn: 13, id: 'acu', label: 'Porto do Açu', variants: ['acu_2030', 't13_acu_terminal', 't13_acu_pescador', 't13_acu_emprego', 't13_acu_licenca'] },
  { turn: 13, id: 'campanha', label: 'Campanha e Justiça', variants: ['promessas_2030', 'promotor_2030', 't13_campanha_legado', 't13_campanha_pesquisa', 't13_campanha_alianca'] },

  { turn: 14, id: 'debate', label: 'Debate', variants: ['debate_2030', 't14_debate_economia', 't14_debate_seguranca', 't14_debate_saude', 't14_debate_legado'] },
  { turn: 14, id: 'greve', label: 'Servidores', variants: ['greve_2030', 't14_greve_professores', 't14_greve_saude', 't14_greve_pm', 't14_greve_lixo'] },

  { turn: 15, id: 'eleicao', label: 'Eleição', variants: ['eleicao_2030', 't15_eleicao_urna', 't15_eleicao_boca', 't15_eleicao_pesquisa', 't15_eleicao_discurso'] },
  { turn: 15, id: 'assessor', label: 'Assessor', variants: ['assessor_final', 't15_assessor_disco', 't15_assessor_backup', 't15_assessor_carta', 't15_assessor_adeus'] }
];

const EMAIL_SLOTS_BY_TURN = EMAIL_SLOTS.reduce((acc, slot) => {
  (acc[slot.turn] = acc[slot.turn] || []).push(slot);
  return acc;
}, {});

/* Quem não estiver em uma vaga entra como avulso (fallback de segurança). */
function slotIds() {
  return new Set(EMAIL_SLOTS.flatMap(s => s.variants));
}
