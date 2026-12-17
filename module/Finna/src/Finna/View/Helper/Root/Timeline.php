<?php

/**
 * Timeline view helper.
 *
 * PHP version 8
 *
 * Copyright (C) The National Library of Finland 2026.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 2,
 * as published by the Free Software Foundation.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, see
 * <https://www.gnu.org/licenses/>.
 *
 * @category VuFind
 * @package  View_Helpers
 * @author   Jaro Ravila <jaro.ravila@helsinki.fi>
 * @license  http://opensource.org/licenses/gpl-2.0.php GNU General Public License
 * @link     https://vufind.org/wiki/development Wiki
 */

namespace Finna\View\Helper\Root;

/**
 * Timeline view helper.
 *
 * @category VuFind
 * @package  View_Helpers
 * @author   Jaro Ravila <jaro.ravila@helsinki.fi>
 * @license  http://opensource.org/licenses/gpl-2.0.php GNU General Public License
 * @link     https://vufind.org/wiki/development Wiki
 */
class Timeline extends \Laminas\View\Helper\AbstractHelper
{
    /**
     * Returns a timeline.
     *
     * @param string $id    ID for the HTML container.
     * @param string $query Search query.
     * @param string $url   Optional API url.
     *
     * @return string
     */
    public function __invoke(string $id, string $query = '', string $url = '')
    {
        return $this->getView()->render(
                'Helpers/timeline.phtml',
                [
                    'id' => $id,
                    'query' => $query,
                    'url' => $url,
                ]
            );
    }
}
