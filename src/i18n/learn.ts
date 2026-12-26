// Content of the "how to learn" section of /fundamentos/. Links: [label, page kind, id].
type Link = [label: string, to: 'hash' | 'technique' | 'kata' | 'situations', id: string];
type Learn = { title: string; metaTitle: string; metaDesc: string; lead: string; steps: { title: string; text: string; links: Link[] }[] };

export const learn: Record<'pt' | 'en', Learn> = {
  "pt": {
    "title": "Como aprender karatê",
    "metaTitle": "Como aprender karatê: guia para iniciantes",
    "metaDesc": "Como aprender karatê do zero: por onde começar, as primeiras bases, socos, chutes e katas, os estilos, as faixas e como se portar no dojo.",
    "lead": "Karatê se aprende no dojo, com alguém que corrige você. O site serve para entender o que treinou e continuar repetindo em casa.",
    "steps": [
      {
        "title": "Escolha um dojo",
        "text": "Visite, assista a uma aula e converse com o sensei. Conhecer os estilos ajuda a escolher.",
        "links": [
          [
            "Os três estilos",
            "hash",
            "estilos"
          ],
          [
            "Como se portar",
            "hash",
            "dojo"
          ]
        ]
      },
      {
        "title": "Firme as bases",
        "text": "O golpe nasce no chão. Sem base, o soco é só braço.",
        "links": [
          [
            "As bases",
            "hash",
            "bases"
          ]
        ]
      },
      {
        "title": "Repita os primeiros golpes",
        "text": "Um soco, uma defesa baixa, uma defesa alta e um chute. Milhares de vezes.",
        "links": [
          [
            "Choku-zuki",
            "technique",
            "choku-zuki"
          ],
          [
            "Gedan-barai",
            "technique",
            "gedan-barai"
          ],
          [
            "Age-uke",
            "technique",
            "age-uke"
          ],
          [
            "Mae-geri",
            "technique",
            "mae-geri"
          ]
        ]
      },
      {
        "title": "Aprenda o primeiro kata",
        "text": "Ele junta base, giro, defesa e soco em uma forma que você treina sozinho.",
        "links": [
          [
            "Taikyoku Shodan",
            "kata",
            "taikyoku-shodan"
          ],
          [
            "Heian Shodan",
            "kata",
            "heian-shodan"
          ]
        ]
      },
      {
        "title": "Teste com alguém na frente",
        "text": "No kumite você descobre a distância e o momento certo. Comece combinado e com controle.",
        "links": [
          [
            "Situações de kumite",
            "situations",
            ""
          ]
        ]
      }
    ]
  },
  "en": {
    "title": "How to learn karate",
    "metaTitle": "How to learn karate: a beginner’s guide",
    "metaDesc": "How to learn karate from zero: where to start, the first stances, punches, kicks and kata, the styles, the belts and how to behave in the dojo.",
    "lead": "Karate is learned in the dojo, with someone who corrects you. Use this site to understand what you trained and to keep repeating it at home.",
    "steps": [
      {
        "title": "Choose a dojo",
        "text": "Visit, watch a class and talk to the sensei. Knowing the styles helps you choose.",
        "links": [
          [
            "The three styles",
            "hash",
            "estilos"
          ],
          [
            "How to behave",
            "hash",
            "dojo"
          ]
        ]
      },
      {
        "title": "Build your stances",
        "text": "The strike is born on the floor. Without a stance, a punch is only an arm.",
        "links": [
          [
            "The stances",
            "hash",
            "bases"
          ]
        ]
      },
      {
        "title": "Repeat the first techniques",
        "text": "One punch, one low block, one high block and one kick. Thousands of times.",
        "links": [
          [
            "Choku-zuki",
            "technique",
            "choku-zuki"
          ],
          [
            "Gedan-barai",
            "technique",
            "gedan-barai"
          ],
          [
            "Age-uke",
            "technique",
            "age-uke"
          ],
          [
            "Mae-geri",
            "technique",
            "mae-geri"
          ]
        ]
      },
      {
        "title": "Learn your first kata",
        "text": "It joins stance, turn, block and punch in a form you can train alone.",
        "links": [
          [
            "Taikyoku Shodan",
            "kata",
            "taikyoku-shodan"
          ],
          [
            "Heian Shodan",
            "kata",
            "heian-shodan"
          ]
        ]
      },
      {
        "title": "Test it with someone in front of you",
        "text": "In kumite you find the distance and the right moment. Start with agreed attacks and with control.",
        "links": [
          [
            "Kumite situations",
            "situations",
            ""
          ]
        ]
      }
    ]
  }
};
