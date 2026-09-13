import fitz # PyMuPDF
import json

def extract_pdf_info(pdf_path, txt_path):
    doc = fitz.open(pdf_path)
    output = []
    for page_num in range(len(doc)):
        page = doc[page_num]
        text = page.get_text("text")
        output.append(f"--- PAGE {page_num + 1} --- \n{text}\n")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(output))
    print(f"Saved {txt_path}, pages: {len(doc)}")

extract_pdf_info("d:/Tandur_Kitchen_restaurant/public/assets/menus/Tandur_Bar_Menu.pdf", "bar_menu_fitz.txt")
extract_pdf_info("d:/Tandur_Kitchen_restaurant/public/assets/menus/Tandur_Food_Menu.pdf", "food_menu_fitz.txt")
