/* Tipo (e nome curto) de FIIs e Fiagros conhecidos, usado no autocompletar do card
   "Adicionar / comprar FII". A lista completa de códigos negociados vem do ranking do
   Fundamentus em dados/mercado.json (atualizado pelo GitHub Actions); esta lista só
   corrige o tipo, que o Fundamentus não informa (ele dá o segmento), e acrescenta os
   Fiagros que não aparecem lá. Para corrigir ou incluir um fundo, edite a linha dele. */
(function () {
  "use strict";
  const L = {
    TIJOLO: {
      HGLG11: "Pátria Log (ex-CSHG Logística)", XPLG11: "XP Log", BTLG11: "BTG Pactual Logística", VILG11: "Vinci Logística",
      LVBI11: "VBI Logístico", BRCO11: "Bresco Logística", PATL11: "Pátria Logística", RBRL11: "RBR Log", SDIL11: "SDI Rio Bravo Renda Logística",
      GTLG11: "Guardian Logística", NEWL11: "Newport Logística", GGRC11: "GGR Covepi Renda", GARE11: "Guardian Real Estate",
      ALZR11: "Alianza Trust Renda Imobiliária", TRXF11: "TRX Real Estate", HGRU11: "Pátria Renda Urbana (ex-CSHG)", RBVA11: "Rio Bravo Renda Varejo",
      XPML11: "XP Malls", VISC11: "Vinci Shopping Centers", HGBS11: "Hedge Brasil Shopping", HSML11: "HSI Malls",
      PVBI11: "VBI Prime Properties", HGRE11: "Pátria Real Estate (ex-CSHG)", JSRE11: "JS Real Estate Multigestão", RBRP11: "RBR Properties",
      BRCR11: "BTG Pactual Corporate Office", HGPO11: "Pátria Prime Offices (ex-CSHG)", RCRB11: "Rio Bravo Renda Corporativa",
      KNRI11: "Kinea Renda Imobiliária", RECT11: "REC Renda Imobiliária", TEPP11: "Tellus Properties", VINO11: "Vinci Offices",
      HCRI11: "Hospital da Criança", NSLU11: "Hospital Nossa Senhora de Lourdes", AIEC11: "Autonomy Edifícios Corporativos"
    },
    PAPEL: {
      KNCR11: "Kinea Rendimentos Imobiliários", KNIP11: "Kinea Índices de Preços", KNHY11: "Kinea High Yield CRI", KNSC11: "Kinea Securities",
      KNUQ11: "Kinea Unique HY CDI", MXRF11: "Maxi Renda", HGCR11: "Pátria Recebíveis Imobiliários (ex-CSHG)", RECR11: "REC Recebíveis Imobiliários",
      CPTS11: "Capitânia Securities II", IRDM11: "Iridium Recebíveis Imobiliários", VGIR11: "Valora RE III", VGIP11: "Valora CRI Índice de Preço",
      VGHF11: "Valora Hedge Fund", MCCI11: "Mauá Capital Recebíveis", MCRE11: "Mauá Capital Real Estate", RBRR11: "RBR Rendimento High Grade",
      RBRY11: "RBR Crédito Imobiliário Estruturado", HABT11: "Habitat Recebíveis", DEVA11: "Devant Recebíveis", BCRI11: "Banestes Recebíveis",
      CVBI11: "VBI CRI", XPCI11: "XP Crédito Imobiliário", VRTA11: "Fator Verità", PLCR11: "Plural Recebíveis", BTCI11: "BTG Pactual Crédito Imobiliário",
      RZAK11: "Riza Akin", URPR11: "Urca Prime Renda", VCJR11: "Vectis Juros Real", AFHI11: "AF Invest CRI", HSAF11: "HSI Ativos Financeiros",
      OUJP11: "Ourinvest JPP", CACR11: "Cartesia Recebíveis", BARI11: "Barigui Rendimentos", MANA11: "Manatí Hedge Fund", SNCI11: "Suno Recebíveis",
      NCHB11: "NCH Brasil Recebíveis", HCTR11: "Hectare CE"
    },
    FOF: {
      BTHF11: "BTG Pactual Real Estate Hedge Fund", KFOF11: "Kinea FoF", HFOF11: "Hedge Top FoFII 3", RBRF11: "RBR Alpha Multiestratégia",
      RBRX11: "RBR Plus Multiestratégia", KISU11: "Kilima Suno 30", XPSF11: "XP Selection FoF", SNFF11: "Suno FoF", OUFF11: "Ourinvest FoF",
      BPFF11: "Brasil Plural Absoluto FoF", RFOF11: "Rio Bravo FoF", HGFF11: "Pátria FoF (ex-CSHG)"
    },
    FIAGRO: {
      RZAG11: "Riza Agro", DCRA11: "", AGRX11: "Exes Araguaia", VGIA11: "Valora CRA", FGAA11: "FG/A Agro", XPCA11: "XP Crédito Agrícola",
      RURA11: "Itaú Asset Rural", SNAG11: "Suno Agro", KNCA11: "Kinea Crédito Agro", CPTR11: "Capitânia Agro Strategies", BBGO11: "BB Crédito Agro",
      EGAF11: "Ecoagro", GCRA11: "Galapagos Crédito Agro", JGPX11: "JGP Crédito Fiagro", VCRA11: "Vectis Crédito Agro", OIAG11: "", HGAG11: "",
      NCRA11: "", AAZQ11: "AZ Quest Agro", PLCA11: ""
    },
    ENERGIA: { SNEL11: "Suno Energias Limpas" },
    "MULTIESTRATÉGIA": { SNME11: "Suno Multiestratégia" }
  };
  const out = {};
  for (const [tipo, fundos] of Object.entries(L)) for (const [tk, nome] of Object.entries(fundos)) out[tk] = { tipo, nome };
  window.LISTA_FIIS = out;
})();
