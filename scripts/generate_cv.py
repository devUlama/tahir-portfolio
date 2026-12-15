"""Regenerate the public CV with Python 3 and ReportLab. Run from any directory."""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

OUTPUT = Path(__file__).resolve().parents[1] / "public" / "tahir-umar-cv.pdf"
NAME = "Tahir Umar"
EMAIL = "tahirumardec2@gmail.com"
GITHUB = "github.com/devUlama"

WIDTH, HEIGHT = A4
LEFT, RIGHT = 46, WIDTH - 46
INK, BODY, BLUE = "#171a22", "#303543", "#234ce5"
MUTED, HAIRLINE = "#505969", "#c7ccd6"
REGULAR, BOLD = "Helvetica", "Helvetica-Bold"


def generate() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = Canvas(str(OUTPUT), pagesize=A4, pageCompression=1, invariant=1, lang="en")
    pdf.setTitle(f"{NAME} | Software Engineer")
    pdf.setAuthor(NAME)
    pdf.setSubject("Curriculum vitae")

    def line(y, x=LEFT, colour=HAIRLINE):
        pdf.setStrokeColor(HexColor(colour))
        pdf.setLineWidth(0.65)
        pdf.line(x, HEIGHT - y, RIGHT, HEIGHT - y)

    def text(y, value, size=11, font=REGULAR, colour=INK, x=LEFT, right=False, link=None):
        width = pdf.stringWidth(value, font, size)
        start = RIGHT - width if right else x
        if start < LEFT - 0.1 or start + width > RIGHT + 0.1:
            raise ValueError(f"Text exceeds column width: {value}")
        pdf.setFillColor(HexColor(colour))
        pdf.setFont(font, size)
        pdf.drawString(start, HEIGHT - y, value)
        if link:
            pdf.linkURL(link, (start, HEIGHT - y - 3, start + width, HEIGHT - y + size))

    def paragraph(y, value, size=11.25, leading=17, x=LEFT):
        for row in simpleSplit(value, REGULAR, size, RIGHT - x):
            text(y, row, size, colour=BODY, x=x)
            y += leading
        return y

    def section(y, label):
        title = label.upper()
        writer = pdf.beginText(LEFT, HEIGHT - y)
        writer.setFont(BOLD, 10)
        writer.setFillColor(HexColor(BLUE))
        writer.setCharSpace(1.25)
        writer.textOut(title)
        writer.setCharSpace(0)
        pdf.drawText(writer)
        line(y - 3.6, LEFT + pdf.stringWidth(title, BOLD, 10) + 1.25 * len(title) + 13)
        return y + 28

    def heading(y, title, detail):
        if pdf.stringWidth(title, BOLD, 13) + pdf.stringWidth(detail, REGULAR, 10) > RIGHT - LEFT - 15:
            raise ValueError(f"Heading is too long: {title}")
        text(y, title, 13, BOLD)
        text(y, detail, 10, colour=MUTED, right=True)
        return y + 20

    text(72, NAME, 43, "Times-Bold")
    text(95, "Software Engineer", 13, BOLD, BLUE)
    text(51, "Kano, Nigeria", 10.5, colour=MUTED, right=True)
    text(71, EMAIL, 11, colour=BLUE, right=True, link=f"mailto:{EMAIL}")
    text(91, GITHUB, 11, colour=BLUE, right=True, link=f"https://{GITHUB}")
    line(115, colour=INK)

    y = paragraph(
        140,
        "I build web applications that help students find course materials and lecturers manage "
        "what they share. My work combines responsive interfaces, relational data modelling "
        "and access control.",
        size=11.5,
        leading=17.5,
    )
    y = section(y + 21, "Selected projects")
    y = heading(y, "FoC-CCMMS", "Django, PostgreSQL")
    y = paragraph(
        y,
        "Built a central course materials system for the Faculty of Computing at Bayero University, "
        "Kano. Modelled course offerings shared across departments. Implemented role and "
        "ownership checks for editing materials and wrote automated tests for those permissions.",
    )
    y = heading(y + 13, "EduVault", "JavaScript, HTML, CSS, PDF.js")
    y = paragraph(
        y,
        "Developed a frontend prototype for browsing study materials by department, level and "
        "semester. Preserved selections with localStorage and displayed lecture notes with PDF.js.",
    )
    y = heading(y + 13, "Wombat Coffee", "HTML, CSS, JavaScript")
    y = paragraph(
        y,
        "Built a responsive coffee shop landing page as a layout study. Used fluid typography, "
        "Flexbox and a collapsible menu to adapt the same content to phones and larger screens.",
    )

    y = section(y + 22, "Industrial training")
    y = heading(y, "SIWES Trainee", "October 2025 – April 2026")
    text(y, "Centre for Information Technology, Bayero University, Kano", 11, BOLD, BODY)
    y = paragraph(
        y + 20,
        "Built EduVault independently during a six-month placement. Debugged layouts across "
        "devices using CSS Grid and Flexbox. Assisted with server rack setup, network cable "
        "testing and hardware and software troubleshooting.",
    )

    y = section(y + 22, "Education")
    y = heading(y, "Computer Science", "Final-year undergraduate")
    text(y, "Bayero University, Kano", 11, colour=BODY)
    text(y, "4.93/5.00 CGPA at Level 300", 11, BOLD, right=True)

    y = section(y + 40, "Technical skills")
    for category, skills in [
        ("Languages", "Python, JavaScript, PHP, Java, C++"),
        ("Web and databases", "Django, PostgreSQL, HTML, CSS"),
        ("Version control", "Git, GitHub"),
    ]:
        text(y, category, 11, BOLD)
        text(y, skills, 11, colour=BODY, x=LEFT + 132)
        y += 19

    if y - 19 > HEIGHT - 38:
        raise ValueError("CV is too long for one page. Shorten the text before exporting.")
    pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    generate()
