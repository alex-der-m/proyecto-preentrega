import chalk from "chalk";

const BASE_URL = "https://fakestoreapi.com/products";

const [, , method, resource, ...args] = process.argv;

const separator = () => console.log(chalk.gray("\n---------------------------------------------"));

async function main() {
  console.log(chalk.cyanBright.bold("===Sistema de Gestión de Productos - FakeStore API ==="));

  try {
    if (!method || !resource) {
      console.log(chalk.yellow("Debes ingresar un comando válido. Ejemplo:"));
      console.log(chalk.white("npm run start -- GET products"));
      return;
    }

    switch (method.toUpperCase()) {
      case "GET":
        if (resource === "products") {
          const res = await fetch(BASE_URL);
          const data = await res.json();

          console.log(chalk.greenBright("Lista de productos (primeros 5):"));
          separator();
          data.slice(0, 5).forEach((prod, i) => {
            console.log(
              chalk.white.bold(`#${i + 1}`),
              chalk.yellowBright(prod.title),
              chalk.gray(`| $${prod.price}`)
            );
          });
          separator();
        } 
        else if (resource.startsWith("products/")) {
          const id = resource.split("/")[1];
          const res = await fetch(`${BASE_URL}/${id}`);
          const data = await res.json();

          console.log(chalk.greenBright(`Producto encontrado (ID ${id}):`));
          separator();
          console.log(chalk.cyanBright(`Título: `) + chalk.white(data.title));
          console.log(chalk.cyanBright(`Precio: `) + chalk.white(`$${data.price}`));
          console.log(chalk.cyanBright(`Categoría: `) + chalk.white(data.category));
          console.log(chalk.cyanBright(`Descripción: `) + chalk.white(data.description));
          separator();
        }
        break;

      case "POST":
        if (resource === "products") {
          const [title, price, category] = args;

          if (!title || !price || !category) {
            console.log(chalk.yellow("Faltan parámetros. Uso correcto:"));
            console.log(chalk.white("npm run start -- POST products <title> <price> <category>"));
            return;
          }

          const newProduct = {
            title,
            price: parseFloat(price),
            category,
          };

          const res = await fetch(BASE_URL, {
            method: "POST",
            body: JSON.stringify(newProduct),
            headers: { "Content-Type": "application/json" },
          });

          const data = await res.json();

          console.log(chalk.greenBright("Producto creado correctamente:"));
          separator();
          console.log(data);
          separator();
        }
        break;

      case "DELETE":
        if (resource.startsWith("products/")) {
          const id = resource.split("/")[1];

          const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
          const data = await res.json();

          console.log(chalk.redBright(`Producto con ID ${id} eliminado con éxito:`));
          separator();
          console.log(data);
          separator();
        }
        break;

      default:
        console.log(chalk.red("Método no reconocido. Usa GET, POST o DELETE."));
    }
  } catch (error) {
    console.error(chalk.redBright("Error al ejecutar la operación:"), error.message);
  } finally {
    console.log(chalk.cyanBright("===Fin del proceso ==="));
  }
}

main();