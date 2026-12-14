// PDF-safe FIT content templates. These preserve the FIT class names and
// nesting used by the supplied Savanna examples; excluded embeds and controls
// are intentionally not represented here.
export const FIT_CONTENT_ELEMENTS = [
  {
    label: "FIT headings",
    html: '<div><h1>Heading 1</h1><h2>Heading 2</h2><h3>Heading 3</h3><h4>Heading 4</h4><h5>Heading 5</h5></div>',
  },
  {
    label: "FIT normal text",
    html: '<div><p><b>Regular Bold:</b> Regular text with <i>italics</i> and <u>underline</u>.</p></div>',
  },
  {
    label: "FIT text highlights",
    html: '<div><p><mark>Mark Highlight:</mark> Highlighted text.</p><p><span class="bold-tertiary">Tertiary Bold:</span> Tertiary text.</p><p><span class="bold-accent">Accent Bold:</span> Accent text.</p></div>',
  },
  {
    label: "FIT image",
    html: '<div><img src="https://raw.githubusercontent.com/Explore-AI/Pictures/master/alx-courses/aice/pictures/Tunde_building_wide.png" alt="Tunde standing in front of Magwaza Tech"></div>',
  },
  {
    label: "FIT image figure",
    html: '<figure><img src="https://raw.githubusercontent.com/Explore-AI/Pictures/master/alx-courses/aice/pictures/Tunde_building_wide.png" alt="Tunde standing in front of Magwaza Tech"><figcaption>Tunde\'s first day at Magwaza Tech.</figcaption></figure>',
  },
  {
    label: "FIT hyperlink",
    html: '<p>Example <a class="hyper-link" href="https://support.google.com/accounts/answer/27441?hl=en" target="_blank">How to create a Google account</a>.</p>',
  },
  {
    label: "FIT callout",
    html: '<div class="callout"><div class="callout-content"><h>Callout heading</h><br>Callout text.</div></div>',
  },
  {
    label: "FIT reflection banner",
    html: '<div class="reflection-element"><h>Reflect:</h><br>Reflection text.</div>',
  },
  {
    label: "FIT four-column coloured content grid",
    html: '<div class="four-column-grid"><div class="bluebox-element"><h>Blue:</h><br>Content.</div><div class="pinkbox-element"><h>Pink:</h><br>Content.</div><div class="greenbox-element"><h>Green:</h><br>Content.</div><div class="navybox-element"><h>Navy:</h><br>Content.</div></div>',
  },
  {
    label: "FIT four-column grey callout grid",
    html: '<div class="four-column-grid"><div class="callout-blue"><div class="callout-blue-content"><h>Example:</h><br>Content.</div></div><div class="callout-pink"><div class="callout-pink-content"><h>Example:</h><br>Content.</div></div><div class="callout-green"><div class="callout-green-content"><h>Example:</h><br>Content.</div></div><div class="callout-navy"><div class="callout-navy-content"><h>Example:</h><br>Content.</div></div></div>',
  },
  {
    label: "FIT four-column tinted accent grid",
    html: '<div class="four-column-grid"><div class="accent-blue"><div class="accent-blue-content"><h>Example:</h><br>Content.</div></div><div class="accent-pink"><div class="accent-pink-content"><h>Example:</h><br>Content.</div></div><div class="accent-green"><div class="accent-green-content"><h>Example:</h><br>Content.</div></div><div class="accent-navy"><div class="accent-navy-content"><h>Example:</h><br>Content.</div></div></div>',
  },
  {
    label: "FIT lesson outcomes",
    html: '<div class="lesson-box"><table class="lesson-table"><tbody><tr><td class="lesson-icon"><img src="https://lh3.googleusercontent.com/d/1_GOo0U9Kmy8A3oENKobQzR0AZoCPvq_5" alt="checklist icon" width="100" height="100"></td><td class="lesson-text"><p>By the <b>end of this lesson</b>, you <span class="bold-tertiary">should be able</span> to:</p><ul class="custom-lo-list"><li>Identify potential opportunities and threats arising from external forces.</li><li>Make informed decisions by considering the bigger picture.</li><li>Develop adaptable business strategies that can thrive in a changing landscape.</li></ul></td></tr></tbody></table></div>',
  },
  {
    label: "FIT code block",
    html: '<div class="code-block"><pre>%%sql\nSELECT\n    Sub_region,\n    Country_name,\n    Land_area\nFROM united_nations.Access_to_Basic_Services\nWHERE Time_period = 2020\nAND Land_area IS NOT NULL;</pre></div>',
  },
  {
    label: "FIT group chat",
    html: '<div class="groupchat-container-top"><p>The <span class="bold-secondary">Bole Builders</span> group chat lights up. Testing what it would look like if the text was too long and wrapped over to the next line.</p></div><div class="groupchat-container-bottom"><p>The <span class="bold-secondary">Bole Builders</span> group chat lights up. Testing what it would look like if the text was too long and wrapped over to the next line.</p></div>',
  },
  {
    label: "FIT topic section",
    html: '<section class="topic-section"><h3 class="topic-header">Topic title</h3><div class="topic-body">Topic content.</div></section>',
  },
  {
    label: "FIT weekly topic layout",
    html: '<div class="week-intro"><div class="overview-body-text">Welcome to <b>Week X</b> of <b>Course Code: Course Name Here</b>! Introduction Paragraph regular text. <b>Introduction Paragraph BOLD text. </b> Introduction Paragraph regular text. <b>Introduction Paragraph BOLD text. </b> Introduction Paragraph regular text. <b>Introduction Paragraph BOLD text</b> Introduction Paragraph regular text. <b>Introduction Paragraph BOLD text. </b> Introduction Paragraph regular text.</div><h2 class="topics-title">Topics for This Week</h2><section class="topic-section"><h3 class="topic-header">Topic 1</h3><div class="topic-body">Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b> Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b></div></section><section class="topic-section"><h3 class="topic-header">Topic 2</h3><div class="topic-body">Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b> Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b></div></section><section class="topic-section"><h3 class="topic-header">Topic 3</h3><div class="topic-body">Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b> Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b></div></section><section class="topic-section"><h3 class="topic-header">Topic 4</h3><div class="topic-body">Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b> Topic Paragraph regular text. Topic Paragraph regular text. Topic Paragraph regular text. <b>Topic Paragraph BOLD text. Topic Paragraph BOLD text. Topic Paragraph BOLD text.</b></div></section></div>',
  },
  {
    label: "FIT custom ALX list",
    html: '<ul class="custom-alx-list"><li>List item one.</li><li>List item two.</li><li>List item three.</li></ul>',
  },
  {
    label: "FIT custom LO list",
    html: '<ul class="custom-lo-list"><li>Learning outcome one.</li><li>Learning outcome two.</li><li>Learning outcome three.</li></ul>',
  },
  {
    label: "FIT task accordion",
    html: '<details><summary class="task-summary"><div><strong>Task Summary</strong> Accordion</div></summary><div class="text-segment"><p>Task content.</p></div></details>',
  },
  {
    label: "FIT submission accordion",
    html: '<details><summary class="submission-summary"><div>Submission Summary or Action</div></summary><div class="text-segment">Submission content.</div></details>',
  },
  {
    label: "FIT content accordion",
    html: '<details><summary class="content-summary"><div>Content Summary Accordion</div></summary><div class="text-segment">Learning content.</div></details>',
  },
  {
    label: "FIT inverted accordion",
    html: '<details><summary class="content-summary-inverted"><div>Inverted Content Summary Accordion</div></summary><div class="text-segment">Lorem ipsum dolor sit amet. At delectus perspiciatis et odit omnis eum minus impedit. In magni mollitia et facere vitae eum alias saepe eum inventore assumenda id quibusdam deserunt id officia voluptates.</div></details>',
  },
  {
    label: "FIT Socratic summary",
    html: '<details><summary class="socratic-summary"><div><b>Socrative Summary:</b> Can contain any amount of text on the front side.</div></summary><div class="text-segment"><p>Lorem ipsum dolor sit amet. At delectus perspiciatis et odit omnis eum minus impedit. In magni mollitia et facere vitae eum alias saepe eum inventore assumenda id quibusdam deserunt id officia voluptates.</p><p>Lorem ipsum dolor sit amet. At delectus perspiciatis et odit omnis eum minus impedit. In magni mollitia et facere vitae eum alias saepe eum inventore assumenda id quibusdam deserunt id officia voluptates.</p></div></details>',
  },
];

export function fitContentElementByLabel(label) {
  return FIT_CONTENT_ELEMENTS.find((element) => element.label === label) || null;
}
