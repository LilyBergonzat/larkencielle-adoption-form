const PRICE = {
    ADH: 17,
    NOTADH: 29,
}

const focusAttachedField = (event) => {
    const target = event.currentTarget;
    const field = target.parentElement.querySelector(`.${target.getAttribute('data-for')}`);

    if (!field) {
        return;
    }

    field.click();
    field.focus();
};

const showHideRemoveButtons = () => {
    if (document.querySelectorAll('.first-part').length > 1) {
        document.querySelectorAll('.remove_animal').forEach(button => button.style.display = 'block');
    } else {
        document.querySelectorAll('.remove_animal').forEach(button => button.style.display = 'none');
    }
}

const removePage = button => button.addEventListener('click', (event) => {
    const parent = event.currentTarget.parentElement;

    parent.nextElementSibling.remove();
    parent.remove();

    showHideRemoveButtons();
});

const synchronizeInputs = (parent, className) => {
    parent.querySelectorAll(`.signatures .${className}`).forEach(input => input.addEventListener('change', event => {
        document.querySelectorAll(`.signatures .${className}, .signatures .${className}2`).forEach(input => {
            if (input.value.trim().length > 0) {
                return;
            }

            input.value = event.currentTarget.value;
        })
    }));
};

const keepDirtyState = inputs => {
    inputs.forEach(input => {
        input.dataset.dirty = '0';
        input.addEventListener('click', () => { input.dataset.dirty = '1'; });
        input.addEventListener('focus', () => { input.dataset.dirty = '1'; });
    });
}

const automaticallyFillPrice = parent => {
    parent.querySelectorAll('.adherent-oui, .adherent-non').forEach(radio => radio.addEventListener('change', (event) => {
        if (!event.currentTarget.checked) {
            return;
        }

        parent.querySelectorAll('.tarif').forEach(input => {
            if (Number(input.dataset.dirty) === 1) {
                return;
            }

            input.value = Number(event.currentTarget.value) === 1 ? PRICE.ADH : PRICE.NOTADH;
        })
    }));
};

document.querySelectorAll('label[data-for]').forEach(label => {
    label.addEventListener('click', focusAttachedField);
    label.addEventListener('focus', focusAttachedField);
});

document.querySelector('#add_animal').addEventListener('click', () => {
    const pageBreak = document.querySelector('.page-break');
    const firstParts = document.querySelectorAll('.first-part');
    const lastFirstPart = firstParts.item(firstParts.length - 1);

    const newPart = lastFirstPart.cloneNode(true);

    // Make radio button names unique to prevent group conflicts
    const timestamp = Date.now();
    newPart.querySelectorAll('input[type="radio"]').forEach(radio => {
        if (radio.name) {
            radio.name = radio.name + '_' + timestamp;
        }
    });

    lastFirstPart.insertAdjacentElement('afterend', newPart);
    lastFirstPart.insertAdjacentElement('afterend', pageBreak.cloneNode(true));

    newPart.querySelectorAll('.remove_animal').forEach(removePage);
    newPart.querySelectorAll('label[data-for]').forEach(label => {
        label.addEventListener('click', focusAttachedField);
        label.addEventListener('focus', focusAttachedField);
    });
    synchronizeInputs(newPart, 'lieu');
    synchronizeInputs(newPart, 'date-signature');
    keepDirtyState(document.querySelectorAll('.tarif'))
    automaticallyFillPrice(newPart);

    showHideRemoveButtons();
});

document.querySelectorAll('.remove_animal').forEach(removePage);

synchronizeInputs(document, 'lieu');
synchronizeInputs(document, 'date-signature');
keepDirtyState(document.querySelectorAll('.tarif'))
automaticallyFillPrice(document);

showHideRemoveButtons();
