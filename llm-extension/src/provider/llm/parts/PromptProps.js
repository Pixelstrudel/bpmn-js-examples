import { html } from 'htm/preact';

import { TextAreaEntry, isTextFieldEntryEdited } from '@bpmn-io/properties-panel';
import { useService } from 'bpmn-js-properties-panel';

export default function(element) {

  return [
    {
      id: 'prompt',
      element,
      component: Prompt,
      isEdited: isTextFieldEntryEdited
    },
    {
      id: 'ask',
      element,
      component: Ask
    }
  ];
}

function Prompt(props) {
  const { element, id } = props;

  const modeling = useService('modeling');
  const translate = useService('translate');
  const debounce = useService('debounceInput');

  const getValue = () => {
    return element.businessObject.prompt || '';
  };

  const setValue = value => {
    return modeling.updateProperties(element, {
      prompt: value
    });
  };

  return html`<${TextAreaEntry}
    id=${ id }
    element=${ element }
    description=${ translate('Describe the process you want to create') }
    label=${ translate('Prompt') }
    getValue=${ getValue }
    setValue=${ setValue }
    debounce=${ debounce }
  />`;
}

function Ask(props) {
  const { element, id } = props;

  const translate = useService('translate');
  const modeling = useService('modeling');

  const ask = () => {
    const response = {
      "actions": [
        {
          "action": "createElement",
          "type": "bpmn:Task",
          "name": "New Task from LLM",
          "x": 300,
          "y": 200
        }
      ]
    };

    const bpmnFactory = modeling.get('bpmnFactory');
    const elementFactory = modeling.get('elementFactory');
    const elementRegistry = modeling.get('elementRegistry');

    const process = elementRegistry.get('Process_1');

    response.actions.forEach(action => {
      if (action.action === 'createElement') {
        const shape = elementFactory.createShape({ type: action.type });
        modeling.createShape(shape, { x: action.x, y: action.y }, process);
        modeling.updateProperties(shape, { name: action.name });
      }
    });
  };

  return html`<button id=${ id } onClick=${ ask }>${ translate('Submit') }</button>`;
}
