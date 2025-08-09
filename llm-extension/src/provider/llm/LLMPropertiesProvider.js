import promptProps from './parts/PromptProps';

const LOW_PRIORITY = 500;


/**
 * A provider with a `#getGroups(element)` method
 * that exposes groups for a diagram element.
 *
 * @param {PropertiesPanel} propertiesPanel
 * @param {Function} translate
 */
export default function LLMPropertiesProvider(propertiesPanel, translate) {

  // API ////////

  /**
   * Return the groups provided for the given element.
   *
   * @param {DiagramElement} element
   *
   * @return {(Object[]) => (Object[])} groups middleware
   */
  this.getGroups = function(element) {

    /**
     * We return a middleware that modifies
     * the existing groups.
     *
     * @param {Object[]} groups
     *
     * @return {Object[]} modified groups
     */
    return function(groups) {
      groups.push(createLLMGroup(element, translate));
      return groups;
    };
  };


  // registration ////////

  // Register our custom magic properties provider.
  // Use a lower priority to ensure it is loaded after
  // the basic BPMN properties.
  propertiesPanel.registerProvider(LOW_PRIORITY, this);
}

LLMPropertiesProvider.$inject = [ 'propertiesPanel', 'translate' ];

// Create the custom llm group
function createLLMGroup(element, translate) {

  // create a group called "LLM Interaction".
  const llmGroup = {
    id: 'llm',
    label: translate('LLM Interaction'),
    entries: promptProps(element)
  };

  return llmGroup;
}
