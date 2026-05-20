// 知识模块 - DOM工具函数
// 简化DOM操作，封装常用功能

const DOMUtils = {
    $: function(selector) {
        return document.querySelector(selector);
    },
    
    $$: function(selector) {
        return document.querySelectorAll(selector);
    },
    
    on: function(element, event, handler) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element) {
            element.addEventListener(event, handler);
        }
    },
    
    delegate: function(container, selector, event, handler) {
        if (typeof container === 'string') {
            container = this.$(container);
        }
        container.addEventListener(event, function(e) {
            const target = e.target.closest(selector);
            if (target) {
                handler.call(target, e, target);
            }
        });
    },
    
    toggleClass: function(element, className, flag) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (flag === undefined) {
            element.classList.toggle(className);
        } else if (flag) {
            element.classList.add(className);
        } else {
            element.classList.remove(className);
        }
    },
    
    removeAllClasses: function(elements, className) {
        const nodes = typeof elements === 'string' ? this.$$(elements) : elements;
        nodes.forEach(node => node.classList.remove(className));
    },
    
    html: function(element, content) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element) {
            element.innerHTML = content;
        }
    },
    
    text: function(element, content) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element) {
            element.textContent = content;
        }
    },
    
    createElement: function(tag, attrs, children) {
        const el = document.createElement(tag);
        
        if (attrs) {
            Object.keys(attrs).forEach(key => {
                if (key === 'class') {
                    el.className = attrs[key];
                } else if (key === 'style') {
                    el.style.cssText = attrs[key];
                } else if (key.startsWith('data-')) {
                    el.setAttribute(key, attrs[key]);
                } else {
                    el[key] = attrs[key];
                }
            });
        }
        
        if (children) {
            if (typeof children === 'string') {
                el.innerHTML = children;
            } else if (Array.isArray(children)) {
                children.forEach(child => {
                    if (typeof child === 'string') {
                        el.appendChild(document.createTextNode(child));
                    } else {
                        el.appendChild(child);
                    }
                });
            }
        }
        
        return el;
    },
    
    insertBefore: function(newEl, targetEl) {
        if (typeof targetEl === 'string') {
            targetEl = this.$(targetEl);
        }
        if (targetEl && targetEl.parentNode) {
            targetEl.parentNode.insertBefore(newEl, targetEl);
        }
    },
    
    insertAfter: function(newEl, targetEl) {
        if (typeof targetEl === 'string') {
            targetEl = this.$(targetEl);
        }
        if (targetEl && targetEl.parentNode) {
            if (targetEl.nextSibling) {
                targetEl.parentNode.insertBefore(newEl, targetEl.nextSibling);
            } else {
                targetEl.parentNode.appendChild(newEl);
            }
        }
    },
    
    remove: function(element) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element && element.parentNode) {
            element.parentNode.removeChild(element);
        }
    },
    
    empty: function(element) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        while (element.firstChild) {
            element.removeChild(element.firstChild);
        }
    },
    
    append: function(parent, child) {
        if (typeof parent === 'string') {
            parent = this.$(parent);
        }
        if (parent && child) {
            if (typeof child === 'string') {
                parent.appendChild(document.createTextNode(child));
            } else {
                parent.appendChild(child);
            }
        }
    },
    
    closest: function(element, selector) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        return element ? element.closest(selector) : null;
    },
    
    attr: function(element, attrName, attrValue) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (!element) return;
        
        if (attrValue === undefined) {
            return element.getAttribute(attrName);
        } else {
            element.setAttribute(attrName, attrValue);
        }
    },
    
    data: function(element, dataKey, dataValue) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (!element) return;
        
        const key = dataKey.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
        if (dataValue === undefined) {
            return element.dataset[key];
        } else {
            element.dataset[key] = dataValue;
        }
    }
};
