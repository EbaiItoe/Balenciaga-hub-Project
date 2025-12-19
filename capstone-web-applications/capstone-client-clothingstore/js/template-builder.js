let templateBuilder = {};

class TemplateBuilder
{
    build(templateName, value, target, callback)
    {
        axios.get(`templates/${templateName}.html`)
            .then(response => {

                const targetEl = document.getElementById(target);

                if (targetEl) {
                    targetEl.innerHTML = "";
                }

                const template = response.data;
                const html = Mustache.render(template, value);

                if (targetEl) {
                    targetEl.innerHTML = html;
                }

                if (callback) callback();
            })
            .catch(err => console.error(err));
    }

    clear(target)
    {
        const element = document.getElementById(target);
        if (element) element.innerHTML = "";
    }

    append(templateName, value, target)
    {
        axios.get(`templates/${templateName}.html`)
            .then(response => {
                const template = response.data;
                const html = Mustache.render(template, value);

                const nodes = this.createElementFromHTML(html);
                const parent = document.getElementById(target);

                if (!parent) return;

                nodes.forEach(node => parent.appendChild(node));

                if (target === "errors")
                {
                    setTimeout(() => {
                        nodes.forEach(node => parent.removeChild(node));
                    }, 3000);
                }
            })
            .catch(error => console.log(error));
    }

    createElementFromHTML(htmlString)
    {
        const div = document.createElement('div');
        div.innerHTML = htmlString.trim();

        return Array.from(div.childNodes);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    templateBuilder = new TemplateBuilder();
});
